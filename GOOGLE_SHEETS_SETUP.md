# Google Sheets Setup Guide for MediFind

## Quick Links

- **Create/Edit Google Sheet:** https://sheets.google.com
- **Google Cloud Console:** https://console.cloud.google.com
- **API Credentials Page:** https://console.cloud.google.com/apis/credentials
- **Google Sheets API:** https://console.cloud.google.com/apis/library/sheets.googleapis.com
- **Your Project Dashboard:** https://console.cloud.google.com/apis/dashboard

---

## Step 1: Create Your Google Sheet

1. Go to **https://sheets.google.com**
2. Click **"+ Create new spreadsheet"**
3. Name it: `MediFind Bookings` (or any name you prefer)
4. Click **Add Sheet** and name the tab: `Bookings`
5. Add headers in row 1:
   ```
   Timestamp | Patient Name | Age | Phone | Hospital Name | Bed Type | Symptoms | Status
   ```

6. **Keep this sheet open** — you'll need the ID from the URL

---

## Step 2: Get Your Spreadsheet ID

The Spreadsheet ID is in the URL. Example:

```
https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j_XXX/edit#gid=0
                              ↑
                    Copy this part (between /d/ and /edit)
```

**Your Spreadsheet ID:** `1a2b3c4d5e6f7g8h9i0j_XXX`

---

## Step 3: Get Your API Key (Browser-side Setup)

### Option A: Public API Key (Browser-side, easiest for dev)

1. Go to **https://console.cloud.google.com/apis/credentials**
2. Click **"+ CREATE CREDENTIALS"** → **API Key**
3. A popup shows your API key (starts with `AIza...`)
4. Copy it for `VITE_GOOGLE_API_KEY`

**⚠️ Warning:** This key is public-facing. For production, use a service account (see Option B).

### Option B: Service Account (Backend-side, more secure)

1. Go to **https://console.cloud.google.com/apis/credentials**
2. Click **"+ CREATE CREDENTIALS"** → **Service Account**
3. Fill in:
   - **Service account name:** `medifind-backend`
   - **Service account ID:** (auto-filled)
   - Click **CREATE & CONTINUE**
4. Skip the optional steps, click **DONE**
5. Click on your new service account
6. Go to **KEYS** tab → **ADD KEY** → **Create new key**
7. Choose **JSON**, click **CREATE**
8. A JSON file downloads — save it as `service-account.json` in your project root

Then in `.env.local`:
```env
GOOGLE_SERVICE_ACCOUNT_FILE=./service-account.json
GOOGLE_SHEETS_ID=your_spreadsheet_id
```

---

## Step 4: Enable Google Sheets API

1. Go to **https://console.cloud.google.com/apis/library/sheets.googleapis.com**
2. Click **ENABLE**
3. Wait 30 seconds for it to activate

---

## Step 5: Share Your Sheet (Backend-side only)

**Only needed if using service account:**

1. Open your MediFind Bookings sheet
2. Click **SHARE** (top right)
3. In the service account JSON, find the `"client_email"` field
4. Share the sheet with that email, giving **Editor** access
5. Click **Share**

---

## Step 6: Configure Your App

### Browser-side Setup (Quick Dev Setup)

Create `.env.local` in `MEDIFIND 3/MEDIFIND 3/`:

```env
VITE_GOOGLE_SHEETS_ID=1a2b3c4d5e6f7g8h9i0j_XXX
VITE_GOOGLE_API_KEY=AIzaSy_abc123xyz...
VITE_GOOGLE_SHEETS_TAB=Bookings
```

### Backend-side Setup (Production-safer)

Create `.env.local` in `MEDIFIND 3/MEDIFIND 3/`:

```env
GOOGLE_SHEETS_ID=1a2b3c4d5e6f7g8h9i0j_XXX
GOOGLE_SERVICE_ACCOUNT_FILE=./service-account.json
GOOGLE_SHEETS_TAB=Bookings
PORT=4000
```

Then place `service-account.json` in `MEDIFIND 3/MEDIFIND 3/` (git-ignored).

---

## Step 7: Run the App

### For Browser-side (VITE_ vars only):
```bash
npm run dev
```

### For Backend-side (both browser + backend):
```bash
# Terminal 1
npm run backend

# Terminal 2
npm run dev
```

---

## Step 8: Test

1. Open **http://localhost:5173**
2. Click **Book Bed** on any hospital
3. Fill the form and submit
4. Check your Google Sheet — a new row should appear in seconds ✅

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **"Invalid Credentials"** | Make sure your API key or service account is correct; check it was copied all the way |
| **No rows appear in sheet** | Check browser console (F12 → Console). Is the API key in `.env.local`? |
| **"API key not recognized"** | API takes 5-10 minutes to activate after enabling. Wait and try again. |
| **"Sheet not found"** | Make sure `VITE_GOOGLE_SHEETS_ID` matches exactly; copy from URL again |
| **CORS errors** | Use backend-side setup (service account) instead of browser API key |

---

## Which Setup Should You Choose?

| Aspect | Browser-side | Backend-side |
|--------|-------------|--------------|
| **Setup Time** | 5 min ⚡ | 15 min 🔧 |
| **Security** | ⚠️ API key exposed | ✅ Key hidden on server |
| **Best For** | Development | Production |
| **Requires** | Just API key | Service account + sharing |

**Recommendation:** Start with **browser-side** for dev, switch to **backend-side** for production.

---

## API Key Restrictions (Optional but Recommended)

To restrict your API key to only Google Sheets:

1. Go to **https://console.cloud.google.com/apis/credentials**
2. Click on your API key name
3. Under **Restrict and configure API key**, click **Application restrictions**
4. Select **HTTP referrers (web sites)**
5. Add `http://localhost:5173*` for dev
6. Under **API restrictions**, select **Restrict key**
7. Choose **Google Sheets API**
8. Click **SAVE**

---

## Next Steps

- ✅ Follow steps 1-7 above
- ✅ Create `.env.local` with your credentials
- ✅ Restart `npm run dev`
- ✅ Test a booking submission
- 📊 Check your Google Sheet for new rows

Good luck! 🚀
