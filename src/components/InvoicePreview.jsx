import React from 'react'

const InvoicePreview = ({ invoice, subtotal, taxAmount, total }) => {
  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatAddress = (info) => {
    const parts = [
      info.address,
      info.city,
      info.state,
      info.zipCode
    ].filter(Boolean)
    return parts.join(', ')
  }

  return (
    <div id="invoice-preview" className="max-w-4xl mx-auto">
      <div className="invoice-container bg-white rounded-2xl shadow-2xl border border-purple-200 p-8 bg-gradient-to-br from-white to-purple-50">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {invoice.companyInfo.name || 'Your Company Name'}
            </h1>
            <div className="text-gray-600 space-y-1">
              {invoice.companyInfo.address && (
                <p>{invoice.companyInfo.address}</p>
              )}
              {formatAddress(invoice.companyInfo) && (
                <p>{formatAddress(invoice.companyInfo)}</p>
              )}
              {invoice.companyInfo.phone && (
                <p>Phone: {invoice.companyInfo.phone}</p>
              )}
              {invoice.companyInfo.email && (
                <p>Email: {invoice.companyInfo.email}</p>
              )}
            </div>
          </div>
          
          <div className="text-right">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">INVOICE</h2>
            {invoice.invoiceNumber && (
              <p className="text-gray-600">
                <span className="font-semibold">Invoice #:</span> {invoice.invoiceNumber}
              </p>
            )}
            {invoice.invoiceDate && (
              <p className="text-gray-600">
                <span className="font-semibold">Date:</span> {formatDate(invoice.invoiceDate)}
              </p>
            )}
            {invoice.dueDate && (
              <p className="text-gray-600">
                <span className="font-semibold">Due Date:</span> {formatDate(invoice.dueDate)}
              </p>
            )}
          </div>
        </div>

        {/* Client Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Bill To:</h3>
            <div className="text-gray-700">
              <p className="font-semibold text-lg">
                {invoice.clientInfo.name || 'Client Name'}
              </p>
              {invoice.clientInfo.address && (
                <p>{invoice.clientInfo.address}</p>
              )}
              {formatAddress(invoice.clientInfo) && (
                <p>{formatAddress(invoice.clientInfo)}</p>
              )}
              {invoice.clientInfo.phone && (
                <p>Phone: {invoice.clientInfo.phone}</p>
              )}
              {invoice.clientInfo.email && (
                <p>Email: {invoice.clientInfo.email}</p>
              )}
            </div>
          </div>
          
          <div className="text-right">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Invoice Summary:</h3>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 inline-block border border-purple-200">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({invoice.taxRate}%):</span>
                  <span className="font-medium">${taxAmount.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-300 pt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        {invoice.items.length > 0 && (
          <div className="mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-purple-100 to-pink-100">
                  <th className="text-left p-4 border border-purple-200 font-bold text-purple-800">
                    Description
                  </th>
                  <th className="text-right p-4 border border-purple-200 font-bold text-purple-800">
                    Quantity
                  </th>
                  <th className="text-right p-4 border border-purple-200 font-bold text-purple-800">
                    Rate
                  </th>
                  <th className="text-right p-4 border border-purple-200 font-bold text-purple-800">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, index) => (
                  <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-purple-50'}>
                    <td className="p-4 border border-purple-200 text-gray-700">
                      {item.description || 'Item description'}
                    </td>
                    <td className="p-4 border border-purple-200 text-right text-gray-700">
                      {item.quantity}
                    </td>
                    <td className="p-4 border border-purple-200 text-right text-gray-700">
                      ${item.rate.toFixed(2)}
                    </td>
                    <td className="p-4 border border-purple-200 text-right font-semibold text-purple-800">
                      ${(item.quantity * item.rate).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Totals */}
        <div className="flex justify-end mb-8">
          <div className="w-72">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <div className="space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span className="font-medium">Subtotal:</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span className="font-medium">Tax ({invoice.taxRate}%):</span>
                  <span className="font-semibold">${taxAmount.toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-purple-300 pt-3">
                  <div className="flex justify-between text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes:</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{invoice.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="border-t-2 border-purple-200 pt-6 mt-8">
          <div className="text-center">
            <p className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              Thank you for your business!
            </p>
            {invoice.companyInfo.name && (
              <p className="text-gray-600 font-medium">{invoice.companyInfo.name}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default InvoicePreview 