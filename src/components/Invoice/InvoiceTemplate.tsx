'use client'

import type { Sale } from '@/types/sales'

interface InvoiceTemplateProps {
  sale: Sale
}

export default function InvoiceTemplate({ sale }: InvoiceTemplateProps) {
  const now = new Date()
  const formattedDate = now.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="w-full bg-white p-8 print:p-0" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <div className="mb-8 pb-8 border-b-2 border-slate-300">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Pharmacy Manager</h1>
            <p className="text-slate-600 mt-1">Professional Pharmacy Management</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-600">
              <p><span className="font-semibold">Invoice #:</span> {sale.invoice_number}</p>
              <p><span className="font-semibold">Date:</span> {formattedDate}</p>
              <p><span className="font-semibold">Time:</span> {new Date(sale.created_at).toLocaleTimeString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Info */}
      {sale.customer_name && (
        <div className="mb-8 grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Bill To:</h3>
            <div className="text-sm text-slate-600">
              <p className="font-semibold text-slate-900">{sale.customer_name}</p>
              {sale.customer_phone && <p>{sale.customer_phone}</p>}
              {sale.customer_email && <p>{sale.customer_email}</p>}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Payment Method:</h3>
            <p className="text-sm text-slate-600 capitalize">
              {sale.payment_method.replace('_', ' ')}
            </p>
            <p className="text-sm text-slate-600 capitalize mt-2">
              Status: <span className="font-semibold">{sale.payment_status}</span>
            </p>
          </div>
        </div>
      )}

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-slate-300 bg-slate-50">
              <th className="text-left py-3 px-4 font-semibold text-slate-900">Description</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900">Qty</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900">Unit Price</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900">Amount</th>
            </tr>
          </thead>
          <tbody>
            {sale.items.map((item, index) => (
              <tr key={index} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="py-3 px-4 text-slate-900">{item.medicine_name}</td>
                <td className="py-3 px-4 text-right text-slate-600">{item.quantity}</td>
                <td className="py-3 px-4 text-right text-slate-600">₹{item.unit_price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right font-semibold text-slate-900">
                  ₹{item.subtotal.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Section */}
      <div className="mb-8 flex justify-end">
        <div className="w-96">
          <div className="space-y-2 mb-4 pb-4 border-b border-slate-300">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Subtotal:</span>
              <span className="text-slate-900 font-semibold">₹{sale.subtotal.toFixed(2)}</span>
            </div>
            {sale.discount_amount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Discount:</span>
                <span className="text-green-600 font-semibold">-₹{sale.discount_amount.toFixed(2)}</span>
              </div>
            )}
            {sale.vat_amount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">VAT/Tax:</span>
                <span className="text-slate-900 font-semibold">₹{sale.vat_amount.toFixed(2)}</span>
              </div>
            )}
          </div>
          <div className="flex justify-between text-lg">
            <span className="font-bold text-slate-900">Total Amount:</span>
            <span className="font-bold text-xl text-blue-600">₹{sale.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {sale.notes && (
        <div className="mb-8 p-4 bg-slate-50 rounded">
          <p className="text-sm font-semibold text-slate-900 mb-1">Notes:</p>
          <p className="text-sm text-slate-600">{sale.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-slate-300 text-center text-xs text-slate-600">
        <p>Thank you for your business!</p>
        <p className="mt-2">Pharmacy Manager - Professional Pharmacy Management System</p>
        <p className="mt-1">This is a computer-generated invoice and requires no signature</p>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
            background: white;
          }
          
          .print\\:p-0 {
            padding: 0;
          }
          
          @page {
            size: A4;
            margin: 1cm;
          }
        }
      `}</style>
    </div>
  )
}
