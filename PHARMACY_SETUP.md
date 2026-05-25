# Pharmacy Management System - Setup & Implementation Guide

## Project Overview

A comprehensive, production-ready pharmacy management system built with Next.js, Redux Toolkit, Tailwind CSS, and Ant Design. Supports multi-store operations with authentication, medicine management, inventory tracking, POS, and invoice generation with PDF export.

## Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)
- Your backend API running (see API Requirements below)

### Installation

1. **Install Dependencies**
```bash
pnpm install
```

2. **Configure Environment**
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set your API base URL:
```env
NEXT_PUBLIC_API_BASE_URL=http://your-api-url:3001/api
```

3. **Run Development Server**
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) - you'll see the login page.

## Tech Stack

- **Frontend Framework**: Next.js 16 with App Router
- **State Management**: Redux Toolkit with typed slices
- **UI Components**: shadcn/ui + Ant Design 5
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **PDF Generation**: jsPDF + html2canvas
- **HTTP Client**: Axios with auto token refresh
- **Icons**: Lucide React

## Project Structure

```
app/
  ├── (auth)/login/          # Login page
  └── (dashboard)/           # Protected dashboard routes
      ├── page.tsx           # Main dashboard
      ├── medicines/         # Medicine CRUD
      ├── inventory/         # Stock management
      ├── pos/               # Point of Sale
      ├── sales/             # Sales history
      └── invoices/          # Invoice management

components/
  ├── Layout/                # Header & Sidebar
  ├── Dashboard/             # Dashboard widgets
  ├── Medicines/             # Medicine components
  ├── POS/                   # POS system components
  └── Invoice/               # Invoice templates

store/                        # Redux store
  ├── index.ts
  └── slices/                # Redux slices
      ├── authSlice.ts
      ├── medicineSlice.ts
      ├── inventorySlice.ts
      ├── dashboardSlice.ts
      ├── posSlice.ts
      ├── salesSlice.ts
      └── storeSlice.ts

lib/
  ├── api.ts                 # API client with interceptors
  ├── auth.ts                # Auth utilities
  └── pdf.ts                 # PDF generation utilities

types/                        # TypeScript interfaces
```

## Core Features

### 1. Authentication & Authorization

**Login Flow:**
- Email + Password authentication
- JWT tokens with refresh mechanism
- Role-based access control (5 roles)
- Protected routes with middleware

**Roles:**
- Admin - Full system access
- Store Manager - Store-specific management
- Pharmacist - Medicine & inventory management
- Cashier - POS only
- Supplier - Supplier dashboard

**Implementation:**
- JWT tokens stored in localStorage
- Auto token refresh on 401 responses
- Role-based component rendering

### 2. Dashboard

**Key Metrics:**
- Total sales (all-time)
- Today's sales
- Monthly revenue
- Low stock alerts
- Expired medicines
- Pending purchases
- Top selling medicines

**Visualizations:**
- Sales trend chart (Recharts)
- Purchase chart
- Profit chart
- Inventory alerts panel

### 3. Medicine Management (CRUD)

**Operations:**
- Create new medicines
- Edit medicine details
- Delete medicines
- Search by name/barcode/brand
- Filter by category/brand/manufacturer
- Batch tracking
- Image support

**Fields:**
- Name, Generic Name, Brand
- Category, Manufacturer
- Batch number, Barcode, SKU
- Dosage, Strength
- Purchase price, Selling price
- Expiry date, Stock quantity
- Rack location
- VAT/Tax, Discount
- Image URL

### 4. Inventory Management

**Stock Operations:**
- Stock In (receive new stock)
- Stock Out (remove stock with reasons)
- Returns processing
- Manual stock adjustments
- Batch-wise tracking
- Expiry tracking

**Alerts:**
- Low stock notifications
- Expired medicine alerts
- Expiring soon warnings

### 5. POS (Point of Sale)

**Features:**
- Medicine search (text + barcode)
- Add to cart with quantity controls
- Discount system (% or fixed amount)
- VAT/Tax calculation
- Multiple payment methods
- Split payments
- Hold invoice capability
- Return/refund support

**Payment Methods:**
- Cash
- Card
- Mobile Banking
- Due/Credit

**Cart Management:**
- Add/remove items
- Update quantities
- Apply discounts
- Calculate totals automatically

### 6. Sales & Invoicing

**Tracking:**
- Complete sales history
- Invoice generation
- Multi-store sales consolidation
- Customer information storage
- Payment status tracking

**Invoice Features:**
- Professional template
- Line item details
- Tax calculations
- Print-optimized layout

### 7. PDF Export

**Capabilities:**
- Generate invoice PDFs
- Print receipts
- Download as PDF
- Professional layout
- Multi-page support

## API Integration

### Expected API Endpoints

The app uses a generic REST API client. Your backend should implement:

```
Authentication:
POST   /auth/login              # Login with email/password
POST   /auth/refresh            # Refresh access token
POST   /auth/logout             # Logout

Medicines:
GET    /medicines               # List medicines (with pagination)
GET    /medicines/:id           # Get medicine details
POST   /medicines               # Create medicine
PUT    /medicines/:id           # Update medicine
DELETE /medicines/:id           # Delete medicine

Inventory:
GET    /inventory/stock-levels  # Get stock levels by store
GET    /inventory/alerts        # Get inventory alerts
POST   /inventory/stock-in      # Create stock in transaction
POST   /inventory/stock-out     # Create stock out transaction

Sales:
POST   /sales                   # Create sale transaction
GET    /sales                   # Get sales history
GET    /sales/:id               # Get sale details
POST   /sales/return            # Process return

Dashboard:
GET    /dashboard/stats         # Get KPI stats
GET    /dashboard/charts        # Get chart data

Stores:
GET    /stores                  # Get all stores
GET    /stores/:id              # Get store details
```

### Response Format

**Login Response:**
```json
{
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "admin|store_manager|pharmacist|cashier|supplier",
    "store_ids": ["store_id_1", "store_id_2"]
  },
  "access_token": "jwt_token",
  "refresh_token": "refresh_token"
}
```

**Medicines List Response:**
```json
{
  "medicines": [...],
  "total": 150
}
```

## Barcode Scanning

### Hardware Scanner
- Attach hardware barcode scanner to device
- Behaves like keyboard input
- Automatically captured in search field

### Software Fallback
- Not implemented in MVP (uses jsbarcode for generation)
- Can be extended with Quagga2 for camera-based scanning

## Multi-Store Support

**Implementation:**
- Store ID passed with every request
- All data filtered by `store_id`
- Store selector in sidebar
- Per-store dashboards, inventory, sales

**Data Separation:**
- Each store has separate inventory
- Users can belong to multiple stores
- Sales/invoices tied to specific stores

## State Management

Redux Toolkit with slices for:
- **authSlice**: User, tokens, authentication state
- **medicineSlice**: Medicines, filters, pagination
- **inventorySlice**: Stock levels, transactions, alerts
- **dashboardSlice**: KPI stats, chart data
- **posSlice**: Cart items, totals, payment
- **salesSlice**: Sales history, transactions
- **storeSlice**: Store list, selected store

**Usage Pattern:**
```typescript
// In components:
const { medicines } = useSelector((state: RootState) => state.medicine)
const dispatch = useDispatch<AppDispatch>()
dispatch(fetchMedicines({ store_id: selectedStoreId }))
```

## Environment Variables

See `.env.local.example` for all available options:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

## Development Workflow

### Add a New Feature

1. **Define Types** (`types/`)
2. **Create Redux Slice** (`store/slices/`)
3. **Add API Client Methods** (`lib/api.ts`)
4. **Create Components** (`components/`)
5. **Create Pages** (`app/(dashboard)/`)

### Testing API Integration

1. Set `NEXT_PUBLIC_API_BASE_URL` to your API
2. Login with valid credentials
3. Check browser Network tab for requests
4. Use Redux DevTools for state debugging

## Common Issues & Solutions

### 401 Unauthorized on API calls
- Token refresh might be failing
- Check `lib/api.ts` interceptor
- Verify refresh endpoint is working

### Components not updating after state change
- Ensure selectors are correct
- Check Redux DevTools for action dispatches
- Verify component subscribed to correct slice

### Styles not applying
- Clear Next.js cache: `rm -rf .next`
- Restart dev server
- Check Tailwind config includes all template paths

## Performance Optimizations

### Already Implemented:
- Server Components where possible
- Memoized selectors in Redux
- Pagination for large lists
- Lazy loading of routes

### Recommendations:
- Add image optimization (next/image)
- Implement data virtualization for long lists
- Cache API responses with SWR
- Add service worker for offline support

## Security Considerations

### Implemented:
- JWT token-based auth
- HttpOnly cookies for tokens (can be enabled)
- Protected routes with middleware
- CORS handling via API client
- Input validation on forms

### Recommendations for Production:
- Implement CSRF protection
- Add rate limiting
- Use environment variables for secrets
- Implement request signing
- Add audit logging
- Enable HTTPS only

## Deployment

### To Vercel:
```bash
# Push to GitHub
git push origin main

# Vercel will auto-deploy
# Set environment variables in Vercel dashboard
```

### Environment Variables to Set:
- `NEXT_PUBLIC_API_BASE_URL` - Your production API URL

## Future Enhancements

### Phase 2:
- Advanced reporting & analytics
- Supplier management module
- Prescription tracking
- Doctor management
- Medicine recalls system
- Batch expiry automation

### Phase 3:
- Mobile app (React Native)
- Offline support
- Real-time sync
- Advanced notifications
- Customer loyalty program

## Support & Documentation

**Architecture Decisions:**
See `/v0_plans/visionary-scheme.md` for detailed planning

**Code Comments:**
Component documentation included in complex sections

**Type Safety:**
Full TypeScript coverage with interfaces in `/types`

## Troubleshooting

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules .next pnpm-lock.yaml
pnpm install
pnpm dev
```

### API Connection Issues
- Verify `NEXT_PUBLIC_API_BASE_URL` is correct
- Check backend is running
- Test API endpoints with Postman/curl
- Check browser console for CORS errors

### State Not Persisting
- Verify Redux is initialized in layout
- Check localStorage isn't disabled
- Confirm Provider wraps app correctly

## License

This project is a v0-generated pharmacy management system.

---

**Last Updated**: May 2026
**Version**: 1.0 MVP
