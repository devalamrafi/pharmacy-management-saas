import { Card } from '@/src/components/ui/card'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/src/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  trend?: 'up' | 'down' | 'neutral'
  percentage?: number
  color?: 'default' | 'success' | 'warning' | 'danger'
}

export default function StatsCard({
  title,
  value,
  trend = 'neutral',
  percentage = 0,
  color = 'default',
}: StatsCardProps) {
  const colorClasses = {
    default: 'bg-blue-50 text-blue-900',
    success: 'bg-green-50 text-green-900',
    warning: 'bg-yellow-50 text-yellow-900',
    danger: 'bg-red-50 text-red-900',
  }

  const trendIcon = {
    up: <TrendingUp className="h-4 w-4 text-green-600" />,
    down: <TrendingDown className="h-4 w-4 text-red-600" />,
    neutral: <Minus className="h-4 w-4 text-slate-400" />,
  }

  return (
    <Card className={cn('p-6', colorClasses[color])}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium opacity-70">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="flex items-center gap-1">
          {trendIcon[trend]}
          <span className={cn(
            'text-sm font-medium',
            trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-slate-400'
          )}>
            {percentage > 0 ? '+' : ''}{percentage.toFixed(1)}%
          </span>
        </div>
      </div>
    </Card>
  )
}
