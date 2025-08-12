import React from 'react'
import { Plus, Trash2, Building2, User, Receipt, CreditCard, FileText, Calculator, Star } from 'lucide-react'

const InvoiceForm = ({
  invoice,
  onInvoiceChange,
  onCompanyInfoChange,
  onClientInfoChange,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
  subtotal,
  taxAmount,
  total,
  onPreviewToggle
}) => {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Invoice Header */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold gradient-text">Invoice Details</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Invoice Number
            </label>
            <input
              type="text"
              value={invoice.invoiceNumber}
              onChange={(e) => onInvoiceChange('invoiceNumber', e.target.value)}
              className="input-field"
              placeholder="INV-001"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Invoice Date
            </label>
            <input
              type="date"
              value={invoice.invoiceDate}
              onChange={(e) => onInvoiceChange('invoiceDate', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Due Date
            </label>
            <input
              type="date"
              value={invoice.dueDate}
              onChange={(e) => onInvoiceChange('dueDate', e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Company Information */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold gradient-text">Company Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name
            </label>
            <input
              type="text"
              value={invoice.companyInfo.name}
              onChange={(e) => onCompanyInfoChange('name', e.target.value)}
              className="input-field"
              placeholder="Your Company Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={invoice.companyInfo.email}
              onChange={(e) => onCompanyInfoChange('email', e.target.value)}
              className="input-field"
              placeholder="company@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              type="tel"
              value={invoice.companyInfo.phone}
              onChange={(e) => onCompanyInfoChange('phone', e.target.value)}
              className="input-field"
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <input
              type="text"
              value={invoice.companyInfo.address}
              onChange={(e) => onCompanyInfoChange('address', e.target.value)}
              className="input-field"
              placeholder="123 Business St"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              value={invoice.companyInfo.city}
              onChange={(e) => onCompanyInfoChange('city', e.target.value)}
              className="input-field"
              placeholder="New York"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State
              </label>
              <input
                type="text"
                value={invoice.companyInfo.state}
                onChange={(e) => onCompanyInfoChange('state', e.target.value)}
                className="input-field"
                placeholder="NY"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ZIP Code
              </label>
              <input
                type="text"
                value={invoice.companyInfo.zipCode}
                onChange={(e) => onCompanyInfoChange('zipCode', e.target.value)}
                className="input-field"
                placeholder="10001"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Client Information */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
            <User className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold gradient-text">Client Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client Name
            </label>
            <input
              type="text"
              value={invoice.clientInfo.name}
              onChange={(e) => onClientInfoChange('name', e.target.value)}
              className="input-field"
              placeholder="Client Company Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={invoice.clientInfo.email}
              onChange={(e) => onClientInfoChange('email', e.target.value)}
              className="input-field"
              placeholder="client@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              type="tel"
              value={invoice.clientInfo.phone}
              onChange={(e) => onClientInfoChange('phone', e.target.value)}
              className="input-field"
              placeholder="+1 (555) 987-6543"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <input
              type="text"
              value={invoice.clientInfo.address}
              onChange={(e) => onClientInfoChange('address', e.target.value)}
              className="input-field"
              placeholder="456 Client Ave"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              value={invoice.clientInfo.city}
              onChange={(e) => onClientInfoChange('city', e.target.value)}
              className="input-field"
              placeholder="Los Angeles"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State
              </label>
              <input
                type="text"
                value={invoice.clientInfo.state}
                onChange={(e) => onClientInfoChange('state', e.target.value)}
                className="input-field"
                placeholder="CA"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ZIP Code
              </label>
              <input
                type="text"
                value={invoice.clientInfo.zipCode}
                onChange={(e) => onClientInfoChange('zipCode', e.target.value)}
                className="input-field"
                placeholder="90210"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl">
              <Receipt className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold gradient-text">Line Items</h2>
          </div>
          <button
            onClick={onAddItem}
            className="btn-primary flex items-center gap-3 animate-float"
          >
            <Plus size={20} />
            Add Item
          </button>
        </div>

        {invoice.items.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Receipt className="w-12 h-12 text-purple-500" />
            </div>
            <p className="text-gray-600 text-lg">No items added yet. Click "Add Item" to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {invoice.items.map((item, index) => (
              <div key={item.id} className="border-2 border-purple-200 rounded-xl p-6 bg-gradient-to-r from-white to-white hover:shadow-lg transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => onUpdateItem(item.id, 'description', e.target.value)}
                      className="input-field"
                      placeholder="Item description"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => onUpdateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                      className="input-field"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rate ($)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) => onUpdateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      className="input-field"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Amount ($)
                    </label>
                    <input
                      type="number"
                      value={(item.quantity * item.rate).toFixed(2)}
                      className="input-field bg-gray-50"
                      readOnly
                    />
                  </div>
                  <div className="md:col-span-1">
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="w-full p-3 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                      title="Remove item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tax and Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold gradient-text">Tax Settings</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tax Rate (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={invoice.taxRate}
              onChange={(e) => onInvoiceChange('taxRate', parseFloat(e.target.value) || 0)}
              className="input-field"
              placeholder="0"
            />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold gradient-text">Notes</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes
            </label>
            <textarea
              value={invoice.notes}
              onChange={(e) => onInvoiceChange('notes', e.target.value)}
              className="input-field h-24 resize-none"
              placeholder="Any additional notes or terms..."
            />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold gradient-text">Summary</h3>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax ({invoice.taxRate}%):</span>
              <span className="font-medium">${taxAmount.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-300 pt-2">
              <div className="flex justify-between">
                <span className="text-lg font-semibold text-gray-900">Total:</span>
                <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={onPreviewToggle}
          className="btn-primary flex items-center gap-3 text-lg px-8 py-4 animate-pulse-glow"
        >
          <Star className="w-6 h-6" />
          Preview Invoice
        </button>
      </div>
    </div>
  )
}

export default InvoiceForm 