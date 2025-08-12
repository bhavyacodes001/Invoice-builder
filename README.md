# Invoice Builder

A responsive invoice generation application built with React JS that allows users to create and manage invoices dynamically. Users can enter client information, add multiple line items, calculate totals and taxes automatically, and export the invoice as a PDF.

## Features

### Invoice Creation
- ✅ Input fields for client details (name, address, invoice number, date)
- ✅ Add multiple items with description, quantity, unit rate, and amount
- ✅ Automatic calculation of subtotal, tax, and grand total
- ✅ Real-time updates as items are added or modified

### Editing and Deletion
- ✅ Edit or remove any added item before generating the final invoice
- ✅ Editable invoice date and number
- ✅ Dynamic form validation and user feedback

### PDF Export
- ✅ Export invoice as downloadable and printable PDF
- ✅ Maintains layout integrity with all invoice details
- ✅ Professional formatting for business use

### User Features
- ✅ Enter and manage client and billing information
- ✅ Add/edit/delete line items in the invoice
- ✅ Auto-calculate subtotal, tax, and total in real-time
- ✅ Export or print the invoice as a PDF
- ✅ Save invoice data as JSON file
- ✅ Responsive design for all devices

## Tech Stack

- **React JS** - Frontend framework
- **TailwindCSS** - Styling and responsive design
- **React Hooks** - State management
- **jsPDF** - PDF generation
- **html2canvas** - HTML to canvas conversion for PDF
- **Lucide React** - Icon library
- **Vite** - Build tool and development server

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd invoice-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## Usage

### Creating an Invoice

1. **Fill in Invoice Details**
   - Enter invoice number, date, and due date
   - Add your company information
   - Add client information

2. **Add Line Items**
   - Click "Add Item" to add new line items
   - Enter description, quantity, and rate
   - Amount is calculated automatically
   - Remove items using the trash icon

3. **Configure Tax and Notes**
   - Set tax rate percentage
   - Add any additional notes or terms

4. **Preview and Export**
   - Switch to "Preview" mode to see the final invoice
   - Use "Export PDF" to download as PDF
   - Use "Print" to print the invoice
   - Use "Save" to save as JSON file

### Features Overview

- **Real-time Calculations**: All totals update automatically as you modify items
- **Professional Layout**: Clean, business-ready invoice design
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **PDF Export**: High-quality PDF generation with proper formatting
- **Print Support**: Optimized for printing with custom print styles
- **Data Persistence**: Save and load invoice data

## Project Structure

```
invoice-builder/
├── src/
│   ├── components/
│   │   ├── InvoiceForm.jsx      # Main form component
│   │   └── InvoicePreview.jsx   # Invoice preview component
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles and Tailwind
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── postcss.config.js           # PostCSS configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm start` - Start development server (alias for dev)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on the repository. 