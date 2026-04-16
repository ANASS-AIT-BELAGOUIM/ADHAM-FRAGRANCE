import { google } from "googleapis";
import { OrderPayload } from "@/types/order";

const SHEET_RANGE = "Feuille 1!A:L";

function getGoogleSheetsConfig() {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!clientEmail || !privateKey || !sheetId) {
    throw new Error("Variables Google Sheets manquantes.");
  }

  return { clientEmail, privateKey, sheetId };
}

export async function appendOrderToGoogleSheets(order: OrderPayload) {
  const { clientEmail, privateKey, sheetId } = getGoogleSheetsConfig();

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: SHEET_RANGE,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: order.items.map((item) => [
        new Date().toLocaleString("fr-FR"),
        order.fullName,
        order.phone,
        order.city,
        order.address,
        item.perfume,
        item.size,
        item.quantity,
        item.unitPrice,
        item.totalPrice,
        order.note || "",
        order.status || "Nouvelle",
      ]),
    },
  });
}
