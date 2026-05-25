'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { fetchStockLevels, fetchInventoryAlerts } from '@/src/store/slices/inventorySlice'
import { RootState, AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/src/components/ui/alert'
import { Plus, AlertTriangle } from 'lucide-react'

export default function InventoryPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { stockLevels, alerts, isLoading } = useSelector((state: RootState) => state.inventory)
  const { selectedStoreId } = useSelector((state: RootState) => state.store)

  useEffect(() => {
    if (selectedStoreId) {
      dispatch(fetchStockLevels(selectedStoreId))
      dispatch(fetchInventoryAlerts(selectedStoreId))
    }
  }, [selectedStoreId, dispatch])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-600 mt-1">Manage stock levels and track inventory</p>
        </div>
        <div className="flex gap-2">
          <Link href="/inventory/stock-in">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Stock In
            </Button>
          </Link>
          <Link href="/inventory/stock-out">
            <Button variant="outline" className="gap-2">
              <Plus className="h-4 w-4" />
              Stock Out
            </Button>
          </Link>
        </div>
      </div>

      {/* Alerts Section */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Inventory Alerts</h2>
          {alerts.map((alert) => (
            <Alert key={alert.id} variant={alert.alert_type === 'danger' ? 'destructive' : 'default'}>
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>{alert.alert_type.replace('_', ' ').toUpperCase()}</AlertTitle>
              <AlertDescription>
                {alert.medicine_name}: {alert.current_stock} units {
                  alert.alert_type === 'expiring_soon' ? `(Expires: ${alert.expiry_date})` : ''
                }
              </AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {/* Stock Levels Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Levels Summary</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-slate-500">Loading stock levels...</p>
          ) : Object.keys(stockLevels).length === 0 ? (
            <p className="text-slate-500">No stock data available</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(stockLevels).slice(0, 8).map(([medicineId, quantity]) => (
                <div key={medicineId} className="p-4 border rounded-lg">
                  <p className="text-sm text-slate-600">Medicine ID: {medicineId}</p>
                  <p className="text-2xl font-bold mt-2">{quantity}</p>
                  <p className="text-xs text-slate-500 mt-1">Units in stock</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/inventory/stock-in">
            <div className="p-6 border rounded-lg hover:bg-slate-50 cursor-pointer transition">
              <h3 className="font-semibold">Stock In</h3>
              <p className="text-sm text-slate-600 mt-1">Receive new stock</p>
            </div>
          </Link>
          <Link href="/inventory/stock-out">
            <div className="p-6 border rounded-lg hover:bg-slate-50 cursor-pointer transition">
              <h3 className="font-semibold">Stock Out</h3>
              <p className="text-sm text-slate-600 mt-1">Remove from inventory</p>
            </div>
          </Link>
          <Link href="/inventory/returns">
            <div className="p-6 border rounded-lg hover:bg-slate-50 cursor-pointer transition">
              <h3 className="font-semibold">Returns</h3>
              <p className="text-sm text-slate-600 mt-1">Process product returns</p>
            </div>
          </Link>
          <Link href="/inventory/adjustments">
            <div className="p-6 border rounded-lg hover:bg-slate-50 cursor-pointer transition">
              <h3 className="font-semibold">Adjustments</h3>
              <p className="text-sm text-slate-600 mt-1">Manual stock adjustments</p>
            </div>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
