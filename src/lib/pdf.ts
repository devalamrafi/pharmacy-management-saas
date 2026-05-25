import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import type { Sale } from '@/types/sales'

export const generateInvoicePDF = async (
  sale: Sale,
  htmlElement: HTMLElement
): Promise<Blob> => {
  try {
    // Create canvas from HTML
    const canvas = await html2canvas(htmlElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    })

    // Calculate dimensions
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    // Calculate image dimensions to fit page
    const imgWidth = pageWidth - 20 // 10mm margins
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    let yPosition = 10

    // Add content to PDF (it might span multiple pages)
    let remainingHeight = imgHeight

    while (remainingHeight > 0) {
      const maxHeight = pageHeight - 20 // Leave 10mm bottom margin

      if (remainingHeight > maxHeight) {
        // Add image to fill the page
        pdf.addImage(imgData, 'PNG', 10, yPosition, imgWidth, maxHeight)
        remainingHeight -= maxHeight
        yPosition = 10

        // Add new page if there's more content
        if (remainingHeight > 0) {
          pdf.addPage()
        }
      } else {
        // Add remaining image
        pdf.addImage(imgData, 'PNG', 10, yPosition, imgWidth, remainingHeight)
        remainingHeight = 0
      }
    }

    return pdf.output('blob')
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw new Error('Failed to generate PDF')
  }
}

export const downloadPDF = async (
  sale: Sale,
  htmlElement: HTMLElement
): Promise<void> => {
  try {
    const blob = await generateInvoicePDF(sale, htmlElement)

    // Create download link
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `Invoice-${sale.invoice_number}.pdf`

    // Trigger download
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // Clean up
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error downloading PDF:', error)
    throw new Error('Failed to download PDF')
  }
}

export const printInvoice = (htmlElement: HTMLElement): void => {
  try {
    const printWindow = window.open('', '', 'height=600,width=800')
    if (!printWindow) throw new Error('Print window could not be opened')

    const htmlContent = htmlElement.innerHTML
    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body {
              font-family: system-ui, -apple-system, sans-serif;
              margin: 0;
              padding: 20px;
              background: white;
            }
            @media print {
              body { margin: 0; padding: 0; }
              @page { margin: 10mm; }
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `)
    printWindow.document.close()

    // Wait for content to load before printing
    setTimeout(() => {
      printWindow.focus()
      printWindow.print()
    }, 250)
  } catch (error) {
    console.error('Error printing invoice:', error)
    throw new Error('Failed to print invoice')
  }
}
