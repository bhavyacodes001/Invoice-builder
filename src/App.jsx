import React, { useState, useEffect } from 'react'
import InvoiceForm from './components/InvoiceForm'
import InvoicePreview from './components/InvoicePreview'
import { Download, Printer, Plus, Save, FileText, Calculator, Users, Zap, Star, CheckCircle, Sparkles } from 'lucide-react'

function App() {
  const [invoice, setInvoice] = useState({
    invoiceNumber: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    companyInfo: {
      name: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      phone: '',
      email: ''
    },
    clientInfo: {
      name: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      phone: '',
      email: ''
    },
    items: [],
    taxRate: 0,
    notes: ''
  })

  const [isPreviewMode, setIsPreviewMode] = useState(false)

  // Calculate totals
  const subtotal = invoice.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  const taxAmount = (subtotal * invoice.taxRate) / 100
  const total = subtotal + taxAmount

  const handleInvoiceChange = (field, value) => {
    setInvoice(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleCompanyInfoChange = (field, value) => {
    setInvoice(prev => ({
      ...prev,
      companyInfo: {
        ...prev.companyInfo,
        [field]: value
      }
    }))
  }

  const handleClientInfoChange = (field, value) => {
    setInvoice(prev => ({
      ...prev,
      clientInfo: {
        ...prev.clientInfo,
        [field]: value
      }
    }))
  }

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0
    }
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }))
  }

  const updateItem = (id, field, value) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value }
          if (field === 'quantity' || field === 'rate') {
            updatedItem.amount = updatedItem.quantity * updatedItem.rate
          }
          return updatedItem
        }
        return item
      })
    }))
  }

  const removeItem = (id) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }))
  }

  const generatePDF = async () => {
    try {
      // Show loading state
      const exportButton = document.getElementById('export-pdf-btn');
      if (exportButton) {
        exportButton.disabled = true;
        exportButton.innerHTML = '<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mx-auto"></div> Generating PDF...';
      }

      // Check if we're in preview mode
      if (!isPreviewMode) {
        throw new Error('Please switch to Preview mode first to generate PDF.');
      }

      // Import libraries
      const { jsPDF } = await import('jspdf');
      const html2canvas = await import('html2canvas');
      
      // Get the invoice preview element
      const element = document.getElementById('invoice-preview');
      if (!element) {
        throw new Error('Invoice preview element not found.');
      }

      // Wait a bit for any animations to complete
      await new Promise(resolve => setTimeout(resolve, 500));

      // Capture the element as canvas with better settings
      const canvas = await html2canvas.default(element, {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        removeContainer: true,
        foreignObjectRendering: false
      });

      // Convert canvas to image data
      const imgData = canvas.toDataURL('image/png', 1.0);

      // Create PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Save the PDF with timestamp
      const timestamp = new Date().toISOString().split('T')[0];
      const fileName = `invoice-${invoice.invoiceNumber || 'draft'}-${timestamp}.pdf`;
      pdf.save(fileName);

      // Show success message
      console.log('PDF generated successfully!');
      
      // Create a temporary success notification
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      notification.innerHTML = '✅ PDF generated successfully!';
      document.body.appendChild(notification);
      
      // Remove notification after 3 seconds
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 3000);
      
    } catch (error) {
      console.error('PDF generation error:', error);
      
      // Create error notification
      const errorNotification = document.createElement('div');
      errorNotification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      errorNotification.innerHTML = `❌ ${error.message}`;
      document.body.appendChild(errorNotification);
      
      // Remove error notification after 5 seconds
      setTimeout(() => {
        if (errorNotification.parentNode) {
          errorNotification.parentNode.removeChild(errorNotification);
        }
      }, 5000);
    } finally {
      // Restore button state
      const exportButton = document.getElementById('export-pdf-btn');
      if (exportButton) {
        exportButton.disabled = false;
        exportButton.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg> Export PDF';
      }
    }
  }

  const printInvoice = () => {
    window.print()
  }

  const saveInvoice = () => {
    const invoiceData = {
      ...invoice,
      subtotal,
      taxAmount,
      total,
      generatedAt: new Date().toISOString()
    }
    
    const dataStr = JSON.stringify(invoiceData)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `invoice-${invoice.invoiceNumber || 'draft'}.json`
    link.click()
    
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Header */}
        <div className="text-center mb-12">
          <div className="relative">
            {/* Animated background elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
            </div>
            
            {/* Main title with gradient */}
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-purple-600 animate-bounce-slow" />
                <h1 className="text-6xl font-black gradient-text">
                  Invoice Builder
                </h1>
                <Sparkles className="w-8 h-8 text-pink-600 animate-bounce-slow" />
              </div>
              <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Create stunning, professional invoices in minutes with our powerful and intuitive builder
              </p>
              
              {/* Feature badges */}
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="feature-card flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-gray-700">Professional Templates</span>
                </div>
                <div className="feature-card flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  <span className="font-semibold text-gray-700">Instant PDF Export</span>
                </div>
                <div className="feature-card flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-gray-700">Auto Calculations</span>
                </div>
                <div className="feature-card flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="font-semibold text-gray-700">Client Management</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="flex justify-center mb-8">
          <div className="glass-effect rounded-2xl p-2 shadow-xl">
            <button
              onClick={() => setIsPreviewMode(false)}
              className={`px-6 py-3 rounded-xl transition-all duration-300 font-semibold ${
                !isPreviewMode
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              <FileText className="w-5 h-5 inline mr-2" />
              Edit Invoice
            </button>
            <button
              onClick={() => setIsPreviewMode(true)}
              className={`px-6 py-3 rounded-xl transition-all duration-300 font-semibold ${
                isPreviewMode
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              <Star className="w-5 h-5 inline mr-2" />
              Preview
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-6 mb-8 no-print">
          <button
            onClick={generatePDF}
            className="btn-primary flex items-center gap-3 animate-pulse-glow"
            id="export-pdf-btn"
            title="Switch to Preview mode first, then click to export PDF"
          >
            <Download size={20} />
            Export PDF
          </button>
          <button
            onClick={printInvoice}
            className="btn-secondary flex items-center gap-3"
          >
            <Printer size={20} />
            Print
          </button>
          <button
            onClick={saveInvoice}
            className="btn-secondary flex items-center gap-3"
          >
            <Save size={20} />
            Save
          </button>
        </div>
        
        {/* Instructions */}
        <div className="text-center text-sm text-gray-600 mb-6">
          <p>💡 <strong>PDF Export Tip:</strong> Switch to "Preview" mode first, then click "Export PDF" for best results!</p>
        </div>

        {/* Main Content */}
        {isPreviewMode ? (
          <InvoicePreview
            invoice={invoice}
            subtotal={subtotal}
            taxAmount={taxAmount}
            total={total}
          />
        ) : (
          <InvoiceForm
            invoice={invoice}
            onInvoiceChange={handleInvoiceChange}
            onCompanyInfoChange={handleCompanyInfoChange}
            onClientInfoChange={handleClientInfoChange}
            onAddItem={addItem}
            onUpdateItem={updateItem}
            onRemoveItem={removeItem}
            subtotal={subtotal}
            taxAmount={taxAmount}
            total={total}
            onPreviewToggle={() => setIsPreviewMode(true)}
          />
        )}
      </div>
    </div>
  )
}

export default App 