# Stock Taking App: setup and use

## 1. Firebase (console.firebase.google.com)
1. Create a project. Add a **Web app** and copy its config into `.env` (see `.env.example`).
2. **Authentication** > Sign-in method > enable **Email/Password**.
3. **Firestore Database** > create (production mode).
4. **Storage** > get started. If the console asks for the **Blaze** plan, that is normal for new projects; the free allowance covers ~750 small photos. Set a budget alert.
5. Deploy rules and indexes: `npx firebase-tools login`, then
   `npx firebase-tools deploy --only firestore,storage --project <your-project-id>`.
   Wait for the indexes to finish building (Firestore > Indexes) before using the Photos list and live scan list.

## 2. First admin (one time, manual)
1. Authentication > Users > **Add user** (your email + password). Copy the **User UID**.
2. Firestore > start collection `admins` > document ID = that UID > field `name` (string) = your name.

## 3. Run locally
```
npm install
npm run dev
```

## 4. Deploy on Netlify
Connect the repo. Build command `npm run build`, publish directory `dist`. Add the six `VITE_FB_*` variables under Site settings > Environment variables. In Firebase Auth > Settings > Authorized domains, add your Netlify domain.

## 5. First-time use (order matters)
1. Log in on the **Admin** tab.
2. Setup > **Staff**: add each person (name + 6-digit PIN). Setup > **Locations**: add racks/godown. Setup > **Sessions**: create a session.
3. **Import**: upload the billing .xlsx. Check the preview, then confirm.
4. Staff log in (name + PIN) on the laptop and scan. On a phone, open the QR link shown by "Phone photos link" and use the **Photos** tab.
5. **Reports** shows live counts (press Refresh). Close the session in Setup > Sessions when finished; it stores a totals snapshot.

## How it works (short)
- The catalog is stored as 40 chunk documents and cached in the browser, so scanning needs no database reads and works offline. Prices are in separate admin-only chunks; staff accounts cannot read them.
- Designs are keyed by brand + style + item name (punctuation and spaces ignored). One photo per design is shared by all sizes. Use Setup > Designs > Merge to fix duplicates such as "EV" / "E V".
- Quick-added items (unknown barcode) are saved to a staff-add list; apply them on the Import page, then add prices with the next import.
- Reports read running counts only, with incremental refresh, to stay inside the free Firestore quota.

## Editing, locks and reset
- Click an item name in Reports (or Details in Setup > Designs) to open the item popup: photo, name/brand/style, and per-size barcode, prices and custom fields, all editable.
- Items you edit by hand are **locked**: the Excel import skips them and lists them in the preview, where you can tick any to let the file overwrite your edit.
- Setup > Backup > "Start over" erases all item data. It forces a full backup download first (catalog, prices and all sessions' counts) and needs you to type RESET. Staff, locations and sessions are kept.
- After updating the app, redeploy the rules once: `npx firebase-tools deploy --only firestore,storage` (the reset button needs the new Storage rule that lets an admin delete photos).

## Good to know
- Import reads a numeric barcode cell as digits. If barcodes have leading zeros, make sure that column is formatted as **Text** in Excel.
- Staff are disabled, not deleted (deleting a login needs a server). Resetting a PIN creates a fresh login and deactivates the old one.
- Custom fields (up to 8) apply to designs and are filled in under Setup > Designs.
- Tests: `npm test` (pure logic). `npm run test:rules` needs Java for the Firestore emulator.
