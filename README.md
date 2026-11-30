# Brook & Key Quick Quote

An offline-first quoting app for Brook & Key home inspections. It runs in the browser on iPhone and iPad, installs to the Home Screen, and works with no signal after the first load. Quotes and pricing are stored on the device.

## What it does

- Client details: name, phone (auto-formatted), email, property address
- Three packages priced by square footage, with mileage and free add-ons
- Standalone services, quoted with or without a package
- Returning client and Veteran / First Responder discounts (5% each, one per quote)
- Saved quotes: search, call or email the client, edit, delete, back up
- Every price, rate and discount is editable in the Settings tab

## Starting prices

| Package | Starts at | Over 1,000 sq ft | Mileage | Free add-ons |
|---|---|---|---|---|
| The Essentials | $395 | +$8 per 100 sq ft | $1/mi after 40 mi | none |
| The Essential Plus | $495 | +$7 per 100 sq ft | $1/mi after 40 mi | 1: Pool Inspection, Main Drain Line Inspection or Radon Testing |
| The Key Advantage | $600 | +$6 per 100 sq ft | $1/mi after 40 mi | 2: Pool Inspection, Main Drain Line Inspection, Radon Testing or Mold Testing - 2 Sample |

| Service | Price |
|---|---|
| Mold Testing - 2 Sample | $225 (extra samples $45 each) |
| Mold Testing - 3 Sample | $275 (extra samples $45 each) |
| Pool Inspection | $125 |
| Main Drain Line Camera Inspection | $200 |
| Radon Testing | $200 + $2 per mile |

## How the math works

- Each started 100 sq ft over 1,000 counts as a full block (1,001 sq ft = 1 block).
- Free add-ons apply automatically to the highest-priced eligible services selected. Only the base price is waived. Extra mold samples and Radon mileage still charge.
- A package's mileage uses the single Miles field: miles over the free 40 are billed at $1.
- Radon's $2 per mile counts from mile 1 and uses the same Miles field.
- A discount applies to the full subtotal, mileage included.

## Put it on GitHub Pages

1. Create a new repository (for example `Brook-Key-Quote`) and upload the files from this folder to the repository root. `index.html` must be at the top level, not inside a folder.
2. Go to Settings > Pages, choose the `main` branch and the `/ (root)` folder, and save.
3. Open `https://YOUR-USERNAME.github.io/REPO-NAME/` after a minute or two.

## Install on iPhone or iPad

1. Open the link in Safari while online.
2. Tap Share, then Add to Home Screen.
3. Open the app once from the Home Screen while online so it can store itself. After that it works with no signal.

## Updating the app

1. Edit the files and upload them to the repository, replacing the old ones.
2. Change `CACHE_NAME` in `sw.js` (for example `brook-key-v2`) so devices pick up the update.
3. On each device, open the app while online, close it fully, and open it again. Saved quotes and pricing are kept.

## Notes

- Saved quotes live in the browser storage of each device. They are not shared between devices. Use Settings > Back up saved quotes to export a copy.
- Clearing Safari website data deletes saved quotes and pricing.
- This app uses its own storage names, so it does not touch data from any other app on the same github.io address.
