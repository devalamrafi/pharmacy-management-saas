'use client'

import Link from 'next/link'
import { useDispatch } from 'react-redux'
import { deleteMedicine } from '@/src/store/slices/medicineSlice'
import { AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/src/components/ui/dropdown-menu'
import { Edit, Trash2, MoreHorizontal } from 'lucide-react'
import type { Medicine } from '@/src/types/medicine'

interface MedicineTableProps {
  medicines: Medicine[]
  isLoading: boolean
  pagination: {
    page: number
    limit: number
    total: number
  }
}

export default function MedicineTable({ medicines, isLoading, pagination }: MedicineTableProps) {
  const dispatch = useDispatch<AppDispatch>()

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this medicine?')) {
      try {
        await dispatch(deleteMedicine(id)).unwrap()
      } catch (error) {
        console.error('Delete error:', error)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="py-8 text-center">
        <p className="text-slate-500">Loading medicines...</p>
      </div>
    )
  }

  if (medicines.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-slate-500">No medicines found. Start by adding a new medicine.</p>
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50">
            <TableHead>Medicine Name</TableHead>
            <TableHead>Brand</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Selling Price</TableHead>
            <TableHead className="text-right">Stock</TableHead>
            <TableHead className="text-right">Expiry Date</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {medicines.map((medicine) => (
            <TableRow key={medicine.id} className="hover:bg-slate-50">
              <TableCell className="font-medium">{medicine.name}</TableCell>
              <TableCell>{medicine.brand || '-'}</TableCell>
              <TableCell>{medicine.category || '-'}</TableCell>
              <TableCell className="text-right">₹{medicine.selling_price.toFixed(2)}</TableCell>
              <TableCell className="text-right">
                <span className={medicine.stock_quantity < 10 ? 'text-red-600 font-semibold' : ''}>
                  {medicine.stock_quantity}
                </span>
              </TableCell>
              <TableCell className="text-right text-sm">
                {medicine.expiry_date ? new Date(medicine.expiry_date).toLocaleDateString() : '-'}
              </TableCell>
              <TableCell className="text-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/medicines/${medicine.id}`}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDelete(medicine.id)}
                      className="text-red-600"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
