import fs from 'fs';
import path from 'path';
import { google } from 'googleapis';

const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_ID || '';
const SHEET_NAME = process.env.GOOGLE_SHEETS_TAB || 'Bookings';
const SERVICE_ACCOUNT_FILE = process.env.GOOGLE_SERVICE_ACCOUNT_FILE || '';
const SERVICE_ACCOUNT_KEY = process.env.GOOGLE_SERVICE_ACCOUNT_KEY || '';

function getServiceAccountCredentials() {
  if (SERVICE_ACCOUNT_KEY) {
    try {
      return JSON.parse(SERVICE_ACCOUNT_KEY);
    } catch (error) {
      throw new Error('Invalid JSON in GOOGLE_SERVICE_ACCOUNT_KEY');
    }
  }

  if (SERVICE_ACCOUNT_FILE) {
    const resolvedPath = path.isAbsolute(SERVICE_ACCOUNT_FILE)
      ? SERVICE_ACCOUNT_FILE
      : path.join(process.cwd(), SERVICE_ACCOUNT_FILE);

    if (!fs.existsSync(resolvedPath)) {
      throw new Error(`Google service account file not found: ${resolvedPath}`);
    }

    const raw = fs.readFileSync(resolvedPath, 'utf8');
    return JSON.parse(raw);
  }

  throw new Error('No Google service account credentials configured. Set GOOGLE_SERVICE_ACCOUNT_KEY or GOOGLE_SERVICE_ACCOUNT_FILE');
}

function getSheetsClient() {
  if (!SPREADSHEET_ID) {
    throw new Error('Missing GOOGLE_SHEETS_ID environment variable');
  }

  const credentials = getServiceAccountCredentials();
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
}

export async function appendBookingToGoogleSheet(booking) {
  try {
    const sheets = getSheetsClient();

    const values = [
      [
        booking.createdAt,
        booking.patientName,
        booking.age,
        booking.phone,
        booking.hospitalName,
        booking.bedType,
        booking.symptoms || '',
        'Pending',
      ],
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:H`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values,
      },
    });

    return { success: true };
  } catch (error) {
    console.error('Google Sheets append error:', error);
    return { success: false, error: error?.message || String(error) };
  }
}
