# API Integration Guide

This guide explains how to connect your backend API to the pharmacy management system.

## Quick Setup

1. **Set API Base URL** in `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://your-api-domain.com/api
```

2. **Test Connection**:
   - Open app in browser
   - Go to login page
   - Try logging in with test credentials
   - Check browser Network tab for API calls

## API Client Configuration

The app uses Axios with automatic token management in `lib/api.ts`:

```typescript
// Auto-attaches JWT token to requests
// Automatically refreshes expired tokens
// Handles 401 errors with retry logic
```

No additional setup needed on frontend - just ensure your backend sends correct response formats.

## Required Endpoints

### Authentication

**POST `/auth/login`**
```json
Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "user": {
    "id": "user_123",
    "name": "John Pharmacist",
    "email": "user@example.com",
    "role": "pharmacist",
    "store_ids": ["store_1", "store_2"]
  },
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc..."
}
```

**POST `/auth/refresh`**
```json
Request:
{
  "refresh_token": "eyJhbGc..."
}

Response:
{
  "access_token": "eyJhbGc..."
}
```

### Medicines

**GET `/medicines?store_id=store_1&page=1&limit=20`**
```json
Response:
{
  "medicines": [
    {
      "id": "med_123",
      "name": "Aspirin",
      "generic_name": "Acetylsalicylic Acid",
      "brand": "Bayer",
      "category": "Pain Relief",
      "manufacturer": "Bayer AG",
      "batch_number": "B001",
      "barcode": "1234567890",
      "sku": "ASP-500",
      "dosage": "Tablet",
      "strength": "500mg",
      "purchase_price": 2.50,
      "selling_price": 5.00,
      "expiry_date": "2025-12-31",
      "stock_quantity": 150,
      "rack_location": "A-15-3",
      "vat_tax": 12,
      "discount": 0,
      "image_url": "https://...",
      "store_id": "store_1"
    }
  ],
  "total": 450
}
```

**POST `/medicines`** (Create Medicine)
```json
Request:
{
  "name": "Aspirin",
  "generic_name": "Acetylsalicylic Acid",
  "brand": "Bayer",
  "category": "Pain Relief",
  "manufacturer": "Bayer AG",
  "batch_number": "B001",
  "barcode": "1234567890",
  "sku": "ASP-500",
  "dosage": "Tablet",
  "strength": "500mg",
  "purchase_price": 2.50,
  "selling_price": 5.00,
  "expiry_date": "2025-12-31",
  "stock_quantity": 150,
  "rack_location": "A-15-3",
  "vat_tax": 12,
  "discount": 0,
  "store_id": "store_1"
}

Response: Same as GET response
```

**PUT `/medicines/{id}`** (Update Medicine)
- Same payload as POST
- Returns updated medicine

**DELETE `/medicines/{id}`**
- Returns 204 No Content

### Inventory

**GET `/inventory/stock-levels?store_id=store_1`**
```json
Response:
{
  "med_123": 150,
  "med_124": 75,
  "med_125": 0
}
```

**GET `/inventory/alerts?store_id=store_1`**
```json
Response:
[
  {
    "id": "alert_1",
    "medicine_id": "med_123",
    "medicine_name": "Aspirin",
    "alert_type": "low_stock",
    "current_stock": 5,
    "threshold": 10,
    "severity": "warning"
  },
  {
    "id": "alert_2",
    "medicine_id": "med_124",
    "medicine_name": "Paracetamol",
    "alert_type": "expired",
    "current_stock": 0,
    "expiry_date": "2024-01-15",
    "severity": "danger"
  }
]
```

**POST `/inventory/stock-in`**
```json
Request:
{
  "store_id": "store_1",
  "medicines": [
    {
      "medicine_id": "med_123",
      "batch_number": "B001",
      "quantity": 100,
      "expiry_date": "2025-12-31"
    }
  ]
}

Response:
[
  {
    "id": "trans_123",
    "store_id": "store_1",
    "medicine_id": "med_123",
    "type": "stock_in",
    "quantity": 100,
    "batch_number": "B001",
    "created_at": "2025-05-14T10:30:00Z"
  }
]
```

**POST `/inventory/stock-out`**
```json
Request:
{
  "store_id": "store_1",
  "medicine_id": "med_123",
  "quantity": 5,
  "reason": "damaged"
}

Response:
{
  "id": "trans_124",
  "store_id": "store_1",
  "medicine_id": "med_123",
  "type": "stock_out",
  "quantity": 5,
  "reason": "damaged",
  "created_at": "2025-05-14T10:30:00Z"
}
```

### Sales

**POST `/sales`**
```json
Request:
{
  "store_id": "store_1",
  "invoice_number": "INV-1715748600000",
  "items": [
    {
      "medicine_id": "med_123",
      "medicine_name": "Aspirin",
      "quantity": 2,
      "unit_price": 5.00,
      "discount_amount": 0,
      "subtotal": 10.00
    }
  ],
  "subtotal": 10.00,
  "discount_amount": 0,
  "vat_amount": 1.20,
  "total": 11.20,
  "payment_method": "cash",
  "payment_status": "paid",
  "cashier_id": "user_123",
  "customer_name": "Mr. Patient",
  "notes": "Regular customer"
}

Response:
{
  "id": "sale_123",
  "invoice_number": "INV-1715748600000",
  "items": [...],
  "total": 11.20,
  "created_at": "2025-05-14T10:30:00Z",
  ...
}
```

**GET `/sales?store_id=store_1&page=1&limit=20`**
```json
Response:
{
  "sales": [
    {
      "id": "sale_123",
      "invoice_number": "INV-001",
      "items": [...],
      "total": 11.20,
      "payment_method": "cash",
      "payment_status": "paid",
      "customer_name": "Mr. Patient",
      "created_at": "2025-05-14T10:30:00Z"
    }
  ],
  "total": 156
}
```

### Dashboard

**GET `/dashboard/stats?store_id=store_1`**
```json
Response:
{
  "total_sales": 45000,
  "todays_sales": 2500,
  "monthly_revenue": 35000,
  "low_stock_count": 3,
  "expired_medicines_count": 1,
  "pending_purchases_count": 5,
  "top_selling_medicines": [
    {
      "id": "med_123",
      "name": "Aspirin",
      "units_sold": 1500,
      "revenue": 7500
    }
  ]
}
```

**GET `/dashboard/charts?store_id=store_1&period=month`**
```json
Response:
{
  "sales": [
    { "date": "2025-05-01", "value": 1500 },
    { "date": "2025-05-02", "value": 2000 },
    ...
  ],
  "purchases": [...],
  "profit": [...]
}
```

## Error Handling

The app expects standard HTTP status codes and error messages:

**400 Bad Request**
```json
{
  "message": "Invalid input"
}
```

**401 Unauthorized**
- Triggers token refresh attempt
- If refresh fails, redirects to login

**404 Not Found**
```json
{
  "message": "Resource not found"
}
```

**500 Server Error**
```json
{
  "message": "Server error occurred"
}
```

## Authentication Flow

1. User enters email/password on login page
2. App calls `POST /auth/login`
3. Backend returns user data + tokens
4. App stores tokens in localStorage
5. App redirects to dashboard
6. Future requests include token: `Authorization: Bearer {token}`
7. If token expires (401 response), app calls `POST /auth/refresh`
8. Token refreshed, request retried automatically

## Token Refresh Strategy

```typescript
// In lib/api.ts, on 401 response:
1. Extract refresh_token from localStorage
2. Call POST /auth/refresh with refresh_token
3. Store new access_token
4. Retry original request with new token
5. If refresh fails, redirect to login
```

## Testing Your API

### Test with Postman/cURL

```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@pharmacy.com","password":"password123"}'

# Get medicines (requires authorization)
curl -X GET 'http://localhost:3001/api/medicines?store_id=store_1' \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create medicine
curl -X POST http://localhost:3001/api/medicines \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Aspirin","selling_price":5.00,...}'
```

### Test in Browser

1. Open browser DevTools (F12)
2. Go to Network tab
3. Login to app
4. Watch API requests
5. Check response format matches expectations

## Pagination

All list endpoints support pagination:

```
GET /medicines?store_id=store_1&page=2&limit=50
```

**Response should include total:**
```json
{
  "medicines": [...],
  "total": 450
}
```

## Filtering

Medicines list supports filters:

```
GET /medicines?store_id=store_1&category=pain_relief&brand=Bayer
```

## Timestamps

All timestamps should be ISO 8601 format:
```
"2025-05-14T10:30:45Z"
```

## Response Headers

Recommended headers from backend:

```
Content-Type: application/json
Access-Control-Allow-Credentials: true
Access-Control-Allow-Origin: http://localhost:3000
```

## Debugging Tips

1. **Check Redux State** - Open Redux DevTools in browser
2. **Network Tab** - See all API calls and responses
3. **Console Errors** - Log messages from API client
4. **API Logs** - Check backend logs for requests

## Common Issues

### 401 on Every Request
- Token not being sent: Check `lib/api.ts` interceptor
- Backend not accepting token: Verify token format is `Bearer {token}`
- Refresh endpoint failing: Test refresh endpoint directly

### CORS Errors
- Backend not sending CORS headers
- Frontend trying to access wrong domain
- Check `NEXT_PUBLIC_API_BASE_URL` matches backend

### Data Not Appearing
- Check API returns correct field names
- Verify store_id is being passed
- Check Redux slice handles response correctly
- Look at Network tab for actual response data

## Next Steps

1. Configure your API base URL in `.env.local`
2. Implement authentication endpoints
3. Implement medicines CRUD endpoints
4. Test each endpoint with sample data
5. Run the app and verify login works
6. Test full workflow: Login → Create Medicine → Add to POS → Create Sale → View Invoice

---

For more details, see PHARMACY_SETUP.md and examine `lib/api.ts` for the HTTP client implementation.
