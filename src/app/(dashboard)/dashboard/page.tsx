'use client'

import AlertsPanel from '@/src/components/Dashboard/AlertsPanel'
import SalesChart from '@/src/components/Dashboard/SalesChart'
import StatsCard from '@/src/components/Dashboard/StatsCard'
import TopSellingMedicines from '@/src/components/Dashboard/TopSellingMedicines'
import { AppDispatch, RootState } from '@/src/store'
import { fetchChartData, fetchDashboardStats } from '@/src/store/slices/dashboardSlice'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'



export default function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { stats, isLoading } = useSelector((state: RootState) => state.dashboard)
  const { selectedStoreId } = useSelector((state: RootState) => state.store)

  useEffect(() => {
    if (selectedStoreId) {
      dispatch(fetchDashboardStats(selectedStoreId))
      dispatch(fetchChartData({ storeId: selectedStoreId, period: 'month' }))
    }
  }, [selectedStoreId, dispatch])

  if (!stats) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Loading dashboard data...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Sales"
          value={`₹${stats.total_sales.toLocaleString()}`}
          trend="up"
          percentage={12.5}
        />
        <StatsCard
          title="Today's Sales"
          value={`₹${stats.todays_sales.toLocaleString()}`}
          trend="up"
          percentage={8.2}
        />
        <StatsCard
          title="Monthly Revenue"
          value={`₹${stats.monthly_revenue.toLocaleString()}`}
          trend="down"
          percentage={-2.1}
        />
        <StatsCard
          title="Low Stock"
          value={stats.low_stock_count.toString()}
          trend="neutral"
          color="warning"
        />
      </div>

      {/* Charts and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <AlertsPanel
          lowStock={stats.low_stock_count}
          expiredMedicines={stats.expired_medicines_count}
          pendingPurchases={stats.pending_purchases_count}
        />
      </div>

      {/* Top Selling Medicines */}
      <TopSellingMedicines medicines={stats.top_selling_medicines} />
    </div>
  )
}
