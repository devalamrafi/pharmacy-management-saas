'use client'

import { useRef, useState } from 'react'
import { Button } from '@/src/components/ui/button'
import { downloadPDF, printInvoice } from '@/src/lib/pdf'

import type { Sale } from '@/src/types/sales'
import { Download, Loader2, Printer } from 'lucide-react'

interface InvoicePDFProps {
  sale: Sale
  children: React.ReactNode
}

export default function InvoicePDF({ sale, children }: InvoicePDFProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [isPrinting, setIsPrinting] = useState(false)

  const handleDownload = async () => {
    if (!contentRef.current) return

    setIsDownloading(true)
    try {
      await downloadPDF(sale, contentRef.current)
    } catch (error) {
      console.error('Download failed:', error)
      alert('Failed to download PDF')
    } finally {
      setIsDownloading(false)
    }
  }

  const handlePrint = () => {
    if (!contentRef.current) return

    setIsPrinting(true)
    try {
      printInvoice(contentRef.current)
    } catch (error) {
      console.error('Print failed:', error)
      alert('Failed to print invoice')
    } finally {
      setIsPrinting(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Action Buttons */}
      <div className="flex gap-2 print:hidden">
        <Button
          onClick={handleDownload}
          disabled={isDownloading}
          className="gap-2"
        >
          {isDownloading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Download PDF
            </>
          )}
        </Button>
        <Button
          onClick={handlePrint}
          disabled={isPrinting}
          variant="outline"
          className="gap-2"
        >
          {isPrinting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Printing...
            </>
          ) : (
            <>
              <Printer className="h-4 w-4" />
              Print
            </>
          )}
        </Button>
      </div>

      {/* Invoice Content */}
      <div ref={contentRef}>
        {children}
      </div>
    </div>
  )
}
