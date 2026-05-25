# Quick Start Guide

Get the pharmacy management system up and running in 5 minutes!

## Prerequisites
- Node.js 18+
- pnpm (or npm)
- Your backend API running

## Installation (2 minutes)

```bash
# 1. Install dependencies
pnpm install

# 2. Create environment file
cp .env.local.example .env.local

# 3. Edit .env.local with your API URL
# NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api

# 4. Start dev server
pnpm dev
```

Visit http://localhost:3000 - You're done! 🎉

## First Login

1. Open http://localhost:3000/login
2. Enter your backend credentials
3. Click "Sign in"
4. You're in the dashboard!

## Key Modules

### 📊 Dashboard
- Click "Dashboard" in sidebar
- See sales, revenue, alerts
- View top-selling medicines

### 💊 Medicines
- Click "Medicines" → "Add Medicine"
- Fill in the form (all fields optional except name & price)
- Create your first medicine!

### 📦 Inventory
- Click "Inventory"
- Click "Stock In" to receive medicine
- Click "Stock Out" to remove items
- View alerts for low stock

### 🛒 POS
- Click "POS"
- Search for medicine by name/barcode
- Add to cart
- Complete payment
- Invoice generates automatically

### 💰 Sales
- Click "Sales" to view all transactions
- Click "Invoices" to see receipts
- Download as PDF or print

## Important Files

| File | Purpose |
|------|---------|
| `.env.local` | Your API configuration |
| `lib/api.ts` | HTTP client - talks to backend |
| `store/` | Redux state management |
| `app/` | Pages and routes |
| `components/` | Reusable UI components |

## Common Tasks

### Change API URL
Edit `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=https://your-api.com/api
```

### Add a New Field to Medicine
1. Edit type in `types/medicine.ts`
2. Update form in `components/Medicines/MedicineForm.tsx`
3. Update table in `components/Medicines/MedicineTable.tsx`

### Change Colors/Styling
- Edit `app/globals.css` for global styles
- Edit components for specific styling
- Uses Tailwind CSS classes

### Debug API Issues
1. Open browser DevTools (F12)
2. Go to Network tab
3. Try an action (like login)
4. See request/response in Network tab
5. Check Redux DevTools for state

## Troubleshooting

### "Cannot find module" error
```bash
pnpm install
pnpm dev
```

### API connection fails
- Check `.env.local` has correct API URL
- Verify backend is running
- Check CORS settings on backend

### Blank page
- Clear browser cache: Ctrl+Shift+Del (or Cmd+Shift+Del on Mac)
- Refresh page

### Login doesn't work
- Verify backend `/auth/login` endpoint exists
- Check credentials are correct
- Look at Network tab to see error

## Example API Response

Your backend's login endpoint should return:

```json
{
  "user": {
    "id": "user123",
    "name": "John Pharmacist",
    "email": "john@pharmacy.com",
    "role": "pharmacist",
    "store_ids": ["store1"]
  },
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc..."
}
```

See `API_INTEGRATION.md` for all required endpoints.

## Next Steps

1. ✅ Set up backend API
2. ✅ Configure `NEXT_PUBLIC_API_BASE_URL`
3. ✅ Test login
4. ✅ Create test medicines
5. ✅ Test POS system
6. ✅ Deploy to production

## Documentation

- **Full Setup**: See `PHARMACY_SETUP.md`
- **API Specs**: See `API_INTEGRATION.md`
- **Build Summary**: See `BUILD_SUMMARY.md`

## Get Help

1. Check the error message
2. Look in browser DevTools
3. Check Redux DevTools
4. Review `API_INTEGRATION.md`
5. Examine component code - it's well-commented!

## Deploy to Vercel

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial pharmacy system"
git push origin main

# 2. Connect to Vercel
# - Go to vercel.com
# - Import your repo
# - Add env variable: NEXT_PUBLIC_API_BASE_URL
# - Deploy!
```

---

## Commands Reference

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run linter

# Database (if needed)
pnpm db:migrate       # Run migrations
pnpm db:seed          # Seed test data
```

## Tips

- Use Redux DevTools browser extension to debug state
- Check Network tab to see API calls
- Responsive design works on mobile
- All pages have help text
- Form validation catches errors

---

**You're all set!** 🚀 Start with the Dashboard and explore from there.

Questions? Check the full documentation files or examine the code - it's well-structured and commented!
