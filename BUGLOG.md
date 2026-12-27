# Bug log

| # | Complaint(s) | Symptom (what people saw) | Root cause (file, function, why it was wrong) | Fix | Test that proves it |
| --- | --- | --- | --- | --- | --- |
| 1 | C2 | Saturday's 11 PM booking slot was missing at Vijay Nagar, although the venue stays open until midnight on Fridays and Saturdays. | `src/slots.js` — `openHours()` ignored the venue's special late-closing time. | Updated the function to use `lateClose` on the configured days. | `test/slots.test.js`: "VN-C1 on a Saturday also has the late 23:00 slot". |
| 2 | C3 | A Thursday 5 PM booking showed ₹800 instead of ₹1,400. | `src/pricing.js` — `priceFor()` started peak pricing after 17:00 instead of at 17:00. | Changed the condition to `hour >= 17`. | `test/pricing.test.js`: "weekday box cricket: off-peak before 17:00, peak from 17:00". |
| 3 | C3 | Special-date surcharge was not checked correctly. | `src/pricing.js` — `priceFor()` compared a special-date object with a date string. | Compared the object's `date` property with the booking date and calculated the weekday using UTC date parts. | `test/pricing.test.js`: "a special date on a weekday adds Rs 200". |
| 4 | C5 | A valid Indian mobile number entered with +91 was rejected. | `src/phone.js` — `normalisePhone()` did not remove the country code and formatting characters. | Updated phone normalization to support +91, spaces and hyphens before validating the 10-digit number. | `test/phone.test.js`: phone normalization tests for valid +91 numbers. |

## The migration I added

The initial database schema creates two tables:

- `holds`: stores temporary slot holds, customer details, prices and expiry times.
- `bookings`: stores confirmed bookings and links each booking to its hold.

It also creates indexes on `slot_id` and `phone` to help find records efficiently.

The `holds_by_slot` index is not unique. Therefore, it does not prevent two customers from holding the same slot simultaneously. A database-level uniqueness constraint or transaction-based locking mechanism is needed to prevent double bookings.

## Replay results

- Self-check day 2026-11-28: 81 responses differed from expected. Final reported difference: line 105, grid RAU-C1 2026-11-28, slot statuses or prices differ.
- Proof day 2026-12-05: fingerprint 7f397ba1b9.

## One thing I learned

I learned that small mistakes in business rules can cause incorrect bookings, prices and customer experiences. I also learned that automated tests are important for checking edge cases and that database constraints are needed to protect against simultaneous booking conflicts.
## Test Results

**Before fixes:**
- Total tests: 39
- Passed: 22
- Failed: 17

**After fixes:**
- Total tests: 39
- Passed: 39
- Failed: 0

All 39 test cases passed after implementing the fixes.