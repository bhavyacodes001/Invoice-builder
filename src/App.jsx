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

      // No preview mode check needed - PDF will work from any mode

      // Import libraries
      const { jsPDF } = await import('jspdf');
      const html2canvas = await import('html2canvas');
      
      // Get the appropriate element based on current mode
      let element;
      let isTemporaryElement = false;
      
      if (isPreviewMode) {
        element = document.getElementById('invoice-preview');
      } else {
        // Create a temporary preview element for PDF generation
        element = document.createElement('div');
        element.id = 'temp-pdf-preview';
        element.className = 'invoice-container bg-white rounded-2xl shadow-2xl border border-purple-200 p-8 bg-gradient-to-br from-white to-purple-50';
        element.style.position = 'absolute';
        element.style.left = '-9999px';
        element.style.top = '-9999px';
        element.style.width = '800px';
        element.style.backgroundColor = 'white';
        
        // Create the preview content
        const previewContent = `
          <div class="flex justify-between items-start mb-8">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">
                ${invoice.companyInfo.name || 'Your Company Name'}
              </h1>
              <div class="text-gray-600 space-y-1">
                ${invoice.companyInfo.address ? `<p>${invoice.companyInfo.address}</p>` : ''}
                ${invoice.companyInfo.city && invoice.companyInfo.state ? `<p>${invoice.companyInfo.city}, ${invoice.companyInfo.state} ${invoice.companyInfo.zipCode || ''}</p>` : ''}
                ${invoice.companyInfo.phone ? `<p>Phone: ${invoice.companyInfo.phone}</p>` : ''}
                ${invoice.companyInfo.email ? `<p>Email: ${invoice.companyInfo.email}</p>` : ''}
              </div>
            </div>
            
            <div class="text-right">
              <h2 class="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">INVOICE</h2>
              ${invoice.invoiceNumber ? `<p class="text-gray-600"><span class="font-semibold">Invoice #:</span> ${invoice.invoiceNumber}</p>` : ''}
              ${invoice.invoiceDate ? `<p class="text-gray-600"><span class="font-semibold">Date:</span> ${new Date(invoice.invoiceDate).toLocaleDateString()}</p>` : ''}
              ${invoice.dueDate ? `<p class="text-gray-600"><span class="font-semibold">Due Date:</span> ${new Date(invoice.dueDate).toLocaleDateString()}</p>` : ''}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-3">Bill To:</h3>
              <div class="text-gray-700">
                <p class="font-semibold text-lg">${invoice.clientInfo.name || 'Client Name'}</p>
                ${invoice.clientInfo.address ? `<p>${invoice.clientInfo.address}</p>` : ''}
                ${invoice.clientInfo.city && invoice.clientInfo.state ? `<p>${invoice.clientInfo.city}, ${invoice.clientInfo.state} ${invoice.clientInfo.zipCode || ''}</p>` : ''}
                ${invoice.clientInfo.phone ? `<p>Phone: ${invoice.clientInfo.phone}</p>` : ''}
                ${invoice.clientInfo.email ? `<p>Email: ${invoice.clientInfo.email}</p>` : ''}
              </div>
            </div>
            
            <div class="text-right">
              <h3 class="text-lg font-semibold text-gray-900 mb-3">Invoice Summary:</h3>
              <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 inline-block border border-purple-200">
                <div class="space-y-2 text-sm">
                  <div class="flex justify-between">
                    <span>Subtotal:</span>
                    <span class="font-medium">$${subtotal.toFixed(2)}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Tax (${invoice.taxRate}%):</span>
                    <span class="font-medium">$${taxAmount.toFixed(2)}</span>
                  </div>
                  <div class="border-t border-gray-300 pt-2">
                    <div class="flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>$${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          ${invoice.items.length > 0 ? `
          <div class="mb-8">
            <table class="w-full border-collapse">
              <thead>
                <tr class="bg-gradient-to-r from-purple-100 to-pink-100">
                  <th class="text-left p-4 border border-purple-200 font-bold text-purple-800">Description</th>
                  <th class="text-right p-4 border border-purple-200 font-bold text-purple-800">Quantity</th>
                  <th class="text-right p-4 border border-purple-200 font-bold text-purple-800">Rate</th>
                  <th class="text-right p-4 border border-purple-200 font-bold text-purple-800">Amount</th>
                </tr>
              </thead>
              <tbody>
                ${invoice.items.map(item => `
                  <tr class="bg-white">
                    <td class="p-4 border border-purple-200 text-gray-700">${item.description || 'Item description'}</td>
                    <td class="p-4 border border-purple-200 text-right text-gray-700">${item.quantity}</td>
                    <td class="p-4 border border-purple-200 text-right text-gray-700">$${item.rate.toFixed(2)}</td>
                    <td class="p-4 border border-purple-200 text-right font-semibold text-purple-800">$${(item.quantity * item.rate).toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          <div class="flex justify-end mb-8">
            <div class="w-72">
              <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                <div class="space-y-3">
                  <div class="flex justify-between text-gray-700">
                    <span class="font-medium">Subtotal:</span>
                    <span class="font-semibold">$${subtotal.toFixed(2)}</span>
                  </div>
                  <div class="flex justify-between text-gray-700">
                    <span class="font-medium">Tax (${invoice.taxRate}%):</span>
                    <span class="font-semibold">$${taxAmount.toFixed(2)}</span>
                  </div>
                  <div class="border-t-2 border-purple-300 pt-3">
                    <div class="flex justify-between text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                      <span>Total:</span>
                      <span>$${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border-t-2 border-purple-200 pt-6 mt-8">
            <div class="text-center">
              <p class="text-lg font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">Thank you for your business!</p>
              ${invoice.companyInfo.name ? `<p class="text-gray-600 font-medium">${invoice.companyInfo.name}</p>` : ''}
            </div>
          </div>
        `;
        
        element.innerHTML = previewContent;
        document.body.appendChild(element);
        isTemporaryElement = true;
      }
      
      if (!element) {
        throw new Error('Invoice content not found.');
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

      // Clean up temporary element if created
      if (isTemporaryElement && element.parentNode) {
        element.parentNode.removeChild(element);
      }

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
            title="Click to export your invoice as PDF"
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
          <p>💡 <strong>PDF Export:</strong> Click "Export PDF" anytime to download your invoice as a professional PDF!</p>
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