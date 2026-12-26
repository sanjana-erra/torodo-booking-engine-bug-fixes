
 // Slot prices in paise. booking-rules.md section 2.
import { readFile } from 'node:fs/promises';

const BASE_PAISE = {
  box_cricket: { offPeak: 80000, peak: 140000, late: 100000 },
  football_5: { offPeak: 100000, peak: 160000, late: 100000 },
};

const SPECIAL_DATES_FILE = new URL('../data/special-dates.json', import.meta.url);

// Read the file on every call, so that the office can add a special date
// without restarting the server.
async function loadSpecialDates() {
  return JSON.parse(await readFile(SPECIAL_DATES_FILE, 'utf8'));
}

/** Price in paise of the one-hour slot starting at `hour` (IST) on `date` (YYYY-MM-DD). */
export async function priceFor(pitch, date, hour) {
  const table = BASE_PAISE[pitch.sport];

  let price = table.offPeak;

  if (hour >= 17) price = table.peak;
  if (hour >= 23) price = table.late;

  const special = await loadSpecialDates();

  const [year, month, dayOfMonth] = date.split('-').map(Number);
  const day = new Date(
    Date.UTC(year, month - 1, dayOfMonth)
  ).getUTCDay();

  const isSpecialDate = special.dates.some(
    item => item.date === date
  );

  if (day === 0 || day === 6 || isSpecialDate) {
    price += special.surchargePaise;
  }

  return price;
}
